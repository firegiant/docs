---
title: FireGiant Driver Extension
description: Install a non-PnP kernel or file system driver with WiX, configure dependencies, and convert an INF installation to MSI.
sidebar:
  order: 4
---

The FireGiant Driver Extension lets you install non-Plug and Play (non-PnP) kernel and file system drivers with Windows Installer. For a simple driver, add one [`fg:Driver` element](/firegiant/schema/buildtools/driver/) to the component that installs the `.sys` file.

If you already install your driver with an INF file, [use the INF as a guide](#convert-an-inf-installation-to-wix) to the files, driver settings, and registry values your driver needs. **The Driver Extension doesn't run the INF.**

:::caution[Licensed feature]
Like the other features in HeatWave Build Tools, the Driver Extension requires a [license file](../firegiant-licensing/).
:::

## Install a kernel driver

Add a reference to the `FireGiant.HeatWave.BuildTools.wixext` NuGet package in your WiX project. The following example declares the extension's namespace with the prefix `fg` and installs a kernel driver named `Foo` in a 64-bit package.

```xml title=FooDriver.wxs
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs"
     xmlns:fg="http://www.firegiant.com/schemas/v4/wxs/heatwave/buildtools">
  <Fragment>
    <Component Id="FooDriver" Directory="System64Folder" Subdirectory="drivers">
      <File Source="build\foo.sys" KeyPath="yes" />

      <fg:Driver Name="Foo" DisplayName="Foo example driver"
                 Type="kernel" Start="demand" ErrorControl="normal"
                 BinaryPath="System32\drivers\foo.sys" />
    </Component>
  </Fragment>
</Wix>
```

Include `<ComponentRef Id="FooDriver" />` in a feature in your package. The two elements in the component work together.

* [`File`](/wix/schema/wxs/file/) installs `foo.sys` from the build directory into the Windows `System32\drivers` directory.
* `fg:Driver` registers `Foo` with the Windows. Set `BinaryPath` to the path where Windows will find the installed driver.

The extension updates the driver configuration when the component is reinstalled and deletes the driver when the component is removed.

### When does the driver start?

The Driver Extension doesn't start or stop the driver. The `Start` attribute tells Windows when to load it. For example, `Start="demand"` lets your application start the driver when a user first needs it. If your driver must load during boot, choose the appropriate [startup type](/firegiant/schema/buildtools/driver/#attributes) for the driver and its dependencies.

### Load order and dependencies

Use `LoadOrderGroup` to specify which group your driver belongs to. Use [`fg:DriverDependency`](/firegiant/schema/buildtools/driverdependency/) to specify what must start before your driver.

For example, the following file system driver belongs to the `System Reserved` group. It depends on the `Bar` driver and the `Baz` load order group. Set `Group="yes"` on the dependency to identify `Baz` as a group.

```xml title=FooFsDriver.wxs
<fg:Driver Name="FooFs" DisplayName="Foo example file system driver"
           Type="fileSystem" Start="boot" ErrorControl="ignore"
           LoadOrderGroup="System Reserved" BinaryPath="System32\drivers\foofs.sys">
  <fg:DriverDependency Name="Bar" />
  <fg:DriverDependency Name="Baz" Group="yes" />
</fg:Driver>
```

## Convert an INF installation to WiX

Start with the INF's install sections and follow the directives to the sections they reference. Author each resource in WiX so Windows Installer can manage it during installation, repair, upgrade, uninstall, and rollback.

The following INF excerpt installs the same `Foo` driver as the first example. It also assigns the driver to a load order group and sets two registry values.

```ini title=Foo.inf
[DefaultInstall.NT]
CopyFiles = Foo.Files

[DestinationDirs]
Foo.Files = 12

[Foo.Files]
foo.sys

[DefaultInstall.NT.Services]
AddService = Foo,,Foo.Service

[Foo.Service]
ServiceBinary  = %12%\foo.sys
ServiceType    = 1
StartType      = 3
ErrorControl   = 1
LoadOrderGroup = NDIS
AddReg         = Foo.AddRegistry

[Foo.AddRegistry]
HKR,,"SupportedFeatures",0x00010001,0xF
HKR,"Parameters","Mode",0x00000000,"Monitor"
```

### Check the files

`CopyFiles` points to `[Foo.Files]`, which lists only `foo.sys`. The entry for `Foo.Files` in `[DestinationDirs]` puts it in directory 12, the Windows `System32\drivers` directory. The example component already installs the file there. If your INF lists support files, add a `File` element for each one in the appropriate directory.

### Match the service settings

`AddService` gives you the driver name (`Foo`) and the section that configures it (`[Foo.Service]`). Compare that section with the `fg:Driver` element.

| INF setting | Equivalent WiX attribute |
| --- | --- |
| `ServiceBinary = %12%\foo.sys` | `BinaryPath="System32\drivers\foo.sys"` |
| `ServiceType = 1` | `Type="kernel"` |
| `StartType = 3` | `Start="demand"` |
| `ErrorControl = 1` | `ErrorControl="normal"` |
| `LoadOrderGroup = NDIS` | `LoadOrderGroup="NDIS"` |

For `Foo`, add `LoadOrderGroup="NDIS"` to `fg:Driver`. If your service section also lists `Dependencies`, add a child `fg:DriverDependency` for each one.

### Add the registry values

In `[Foo.Service]`, `AddReg` points to `[Foo.AddRegistry]`, which defines two values the driver needs at startup.

The meaning of `HKR` depends on [which INF section references the registry entries](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/inf-addreg-directive). Here, `AddReg` appears in the service section, so `HKR` refers to the service key for `Foo`. Use the service's `Name` when building that key, even if its `DisplayName` is different.

Add these [`RegistryValue` elements](/wix/schema/wxs/registryvalue/) to the `FooDriver` component alongside `fg:Driver`.

```xml title=FooDriver.wxs
<RegistryKey Root="HKLM" Key="SYSTEM\CurrentControlSet\Services\Foo">
  <RegistryValue Name="SupportedFeatures" Type="integer" Value="15" />
  <RegistryKey Key="Parameters">
    <RegistryValue Name="Mode" Type="string" Value="Monitor" />
  </RegistryKey>
</RegistryKey>
```

The first INF entry specifies a DWORD (`0x00010001`) with the value `0xF` (decimal `15`). The second specifies a string (`0x00000000`) under the `Parameters` subkey. Use the names, types, and data from your driver's INF.

## Troubleshoot a driver that won't start

If Windows reports "The system cannot find the file specified" even though the `.sys` file is present, the driver might be missing a registry value.

To check the installed configuration, replace `Foo` with your driver's name and run both commands.

```bat
sc.exe qc Foo
reg.exe query "HKLM\SYSTEM\CurrentControlSet\Services\Foo" /s
```

Compare the first command's output with the INF's service section. Check the binary path, startup type, load order group, and dependencies. Verify that the driver and any support files are in their expected directories.

Compare the second command's output with the service's `AddReg` entries, including values under subkeys. For example, `sc.exe qc Foo` can show the correct service settings even if the `Parameters\Mode` value is missing.
