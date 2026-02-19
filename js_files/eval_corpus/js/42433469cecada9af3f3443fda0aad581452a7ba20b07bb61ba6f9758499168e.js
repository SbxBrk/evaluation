
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    Uint16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(5);
    new Uint16Array(v0);
FuzzerInjectionPoint(6);
    let {...v9} = v0;
FuzzerInjectionPoint(7);
    v9.c = v9;
FuzzerInjectionPoint(8);
    v9.c.constructor;
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v13 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(f1, v0, v13);
FuzzerInjectionPoint(15);