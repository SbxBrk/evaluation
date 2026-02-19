
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new BigUint64Array(3916);
FuzzerInjectionPoint(3);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
        let v8 = v3[185];
FuzzerInjectionPoint(5);
        v8--;
FuzzerInjectionPoint(6);
        const v10 = v8 - v8;
FuzzerInjectionPoint(7);
        return v10 << v10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v12 = f4();
FuzzerInjectionPoint(10);
    f4(3916, v12, v12);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(13);
const v15 = v14.flat();
FuzzerInjectionPoint(14);
v15[1455971202] = f0;
FuzzerInjectionPoint(15);
function f16(a17) {
FuzzerInjectionPoint(16);
    const v18 = v15[1455971202];
FuzzerInjectionPoint(17);
    try { v18(); } catch (e) {}
FuzzerInjectionPoint(18);
    return v14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f16();
FuzzerInjectionPoint(21);
f16();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(23);
f16();
FuzzerInjectionPoint(24);