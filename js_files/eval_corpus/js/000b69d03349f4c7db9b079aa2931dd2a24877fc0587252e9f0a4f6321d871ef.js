
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<=)/vgiy;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        return BigUint64Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8) {
FuzzerInjectionPoint(8);
        return a4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f9(a10, a11) {
FuzzerInjectionPoint(11);
        a10(v5);
FuzzerInjectionPoint(12);
        BigUint64Array[arguments] &= -1e-15;
FuzzerInjectionPoint(13);
        return a10;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    try { Promise.call(v0); } catch (e) {}
FuzzerInjectionPoint(16);
    new Promise(f9);
FuzzerInjectionPoint(17);
    Object.defineProperty(v5, 65536, { enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(18);
    return Promise;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3(-1e-15);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(23);
f3(-1e-15);
FuzzerInjectionPoint(24);