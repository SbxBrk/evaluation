
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return Uint8ClampedArray;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2();
FuzzerInjectionPoint(5);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2.BYTES_PER_ELEMENT = f2;
FuzzerInjectionPoint(10);
const v12 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(11);
v12.execution;
FuzzerInjectionPoint(12);
const v14 = gc(v12);
FuzzerInjectionPoint(13);
v14.constructor = f2;
FuzzerInjectionPoint(14);
v14.finally(13);
FuzzerInjectionPoint(15);
const v18 = constructor().load;
FuzzerInjectionPoint(16);
v18.e = v18;
FuzzerInjectionPoint(17);
const v19 = new v18();
FuzzerInjectionPoint(18);
v19.constructor = f2;
FuzzerInjectionPoint(19);
v19.constructor();
FuzzerInjectionPoint(20);