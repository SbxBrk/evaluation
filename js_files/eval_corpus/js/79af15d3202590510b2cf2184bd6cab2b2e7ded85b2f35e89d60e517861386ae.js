
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = /abc?/musg;
FuzzerInjectionPoint(4);
v2.a = -1856185337;
FuzzerInjectionPoint(5);
const v3 = /W/dsgi;
FuzzerInjectionPoint(6);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(7);
function f5(a6, a7) {
FuzzerInjectionPoint(8);
    a7.a = a7;
FuzzerInjectionPoint(9);
    const v9 = ({ 105: a6 })[105];
FuzzerInjectionPoint(10);
    function f10() {
FuzzerInjectionPoint(11);
        return v9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(v9, "a", { configurable: true, get: f10, set: C0 });
FuzzerInjectionPoint(14);
    return C0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(v3, v3);
FuzzerInjectionPoint(17);
f5(v2.__proto__, f5);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(19);
f5(v4, v2);