
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        v2.__proto__ = {};
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    for (let [v7] of "byteLength") {
FuzzerInjectionPoint(10);
        f4();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4.e = C1;
FuzzerInjectionPoint(13);
    return "byteLength";
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3.prototype.constructor(v2);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();