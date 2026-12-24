// ============================================================================
// 14 — Type Guards & Type Narrowing (`typeof` & `instanceof`)
// ============================================================================

// 1. Type Guard using `typeof`
function inspectValue(arg: string | number): string {
  if (typeof arg === "number") {
    return `Number squared: ${arg * arg}`;
  }
  if (typeof arg === "string") {
    return `String uppercase: ${arg.toUpperCase()}`;
  }
  throw new Error("Unsupported type");
}

console.log(inspectValue(6));
console.log(inspectValue("typescript"));

// 2. Type Guard using `instanceof` (for class instances)
class TvRemote {
  switchTvOff(): void {
    console.log("Switching TV off...");
  }
}

class CarRemote {
  switchCarOff(): void {
    console.log("Switching Car off...");
  }
}

function powerOffDevice(device: TvRemote | CarRemote): void {
  if (device instanceof TvRemote) {
    device.switchTvOff();
  } else if (device instanceof CarRemote) {
    device.switchCarOff();
  }
}

powerOffDevice(new TvRemote());
powerOffDevice(new CarRemote());
