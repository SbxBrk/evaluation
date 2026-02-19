
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (9.331726960053576e+307).__proto__;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        const v9 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(7);
        v9[0] = v1;
FuzzerInjectionPoint(8);
        const v10 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(9);
        function f11() {
FuzzerInjectionPoint(10);
            Math.expm1(v10);
FuzzerInjectionPoint(11);
            return v9;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    class C14 {

    }
FuzzerInjectionPoint(16);
    function f15(a16, a17) {
FuzzerInjectionPoint(17);
        C14();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f6();
FuzzerInjectionPoint(20);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
C2.valueOf = f3;
FuzzerInjectionPoint(23);
C2 / -1.9926507316660036;
FuzzerInjectionPoint(24);
C2 >>> 4;
FuzzerInjectionPoint(25);
Object.defineProperty(C2, "constructor", { writable: true, configurable: true, enumerable: true, value: f3 });
FuzzerInjectionPoint(26);
const t25 = C2.constructor;
FuzzerInjectionPoint(27);
t25();