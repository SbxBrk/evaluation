
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [C0,C0];
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        const v8 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(7);
        v8[0] = v8;
FuzzerInjectionPoint(8);
        const v9 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(9);
        function f10() {
FuzzerInjectionPoint(10);
            Math.expm1(v9);
FuzzerInjectionPoint(11);
            return v8;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(14);
        return f10();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(18);
    return f5;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v1.valueOf = f2;
FuzzerInjectionPoint(21);
const v17 = v1 / -1.9926507316660036;
FuzzerInjectionPoint(22);
const v18 = v1 >>> 4;
FuzzerInjectionPoint(23);
Object.defineProperty(C0, "constructor", { writable: true, configurable: true, enumerable: true, value: f2 });
FuzzerInjectionPoint(24);
const t23 = C0.constructor;
FuzzerInjectionPoint(25);
t23(v17, C0);
FuzzerInjectionPoint(26);
const v21 = C0.constructor;
FuzzerInjectionPoint(27);
v21(C0, f2, v21, v18, v1);