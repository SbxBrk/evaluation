
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 809;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
const v4 = new Uint8Array();
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    v7.c = v7;
FuzzerInjectionPoint(7);
    v7.h = v7;
FuzzerInjectionPoint(8);
    v7.f = v4;
FuzzerInjectionPoint(9);
    v7.c = v7;
FuzzerInjectionPoint(10);
    v7.f = v7;
FuzzerInjectionPoint(11);
    const v8 = v4[v1];
FuzzerInjectionPoint(12);
    v8 ?? v8;
FuzzerInjectionPoint(13);
    v8 ?? v8;
FuzzerInjectionPoint(14);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(15);
    const t14 = this?.BigInt64Array;
FuzzerInjectionPoint(16);
    new t14(0.9465582471935173, 0.9465582471935173, v1);
FuzzerInjectionPoint(17);
    function f15() {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f15.name = f15;
FuzzerInjectionPoint(20);
    function f16(a17) {
FuzzerInjectionPoint(21);
        return a17;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    Object.defineProperty(this, 10, { configurable: true, enumerable: true, get: f15, set: f16 });
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f5(f5(v4));
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(27);
f5(v2);
FuzzerInjectionPoint(28);