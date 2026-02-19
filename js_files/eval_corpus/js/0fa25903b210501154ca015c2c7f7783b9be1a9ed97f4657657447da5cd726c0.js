
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

new C1();

try { new Uint16Array(0); } catch (e) {}

try { Uint16Array.entries(); } catch (e) {}

Uint8ClampedArray.length = Uint8ClampedArray;

Uint16Array ?? Uint16Array;

16 - 16;

new Uint8ClampedArray(16);

new Uint8ClampedArray(9);

2989 & 2989;

new Int16Array(16);

C1?.constructor;

!Date;

function f29(a30, a31, a32) {

    a30 ?? a31;

    return Uint8ClampedArray;

}

const v37 = new Worker(f29, { type: "function" });

try { v37.terminateAndWait(); } catch (e) {}

v37.onmessage = Date;