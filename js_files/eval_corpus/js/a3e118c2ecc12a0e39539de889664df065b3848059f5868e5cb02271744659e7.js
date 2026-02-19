
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [1000000000.0,5.776080410044521e+307,-629.1743452959877,82.67909905056104,-1000000.0,147.2113827400426];
FuzzerInjectionPoint(3);
    const v2 = {};
FuzzerInjectionPoint(4);
    v2.f = v2;
FuzzerInjectionPoint(5);
    for (const v3 in v2) {
FuzzerInjectionPoint(6);
        v2[3912271390] *= v1;
FuzzerInjectionPoint(7);
        const v4 = [f0,f0,f0];
FuzzerInjectionPoint(8);
        v4[23588] = -163530867;
FuzzerInjectionPoint(9);
        let [...v7] = v4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v8 = f0.prototype;
FuzzerInjectionPoint(14);
v8.constructor(f0, v8);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);