
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

delete C0[3];

gc({ execution: "async", type: "minor" });

function f7() {

    return f7;

}

const v11 = this.WebAssembly.Suspending;

f7();

const v13 = new v11(Uint8ClampedArray);

v13.propertyIsEnumerable;