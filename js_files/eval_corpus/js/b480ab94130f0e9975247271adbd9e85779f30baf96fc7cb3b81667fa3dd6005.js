
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        C1[37];
FuzzerInjectionPoint(6);
        function f4() {
FuzzerInjectionPoint(7);
            return f4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v5 = C1.__proto__;
FuzzerInjectionPoint(10);
        let v7 = Float32Array(v5, v5, 37);
FuzzerInjectionPoint(11);
        function f8() {
FuzzerInjectionPoint(12);
            v7 &&= v7;
FuzzerInjectionPoint(13);
            return f8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v9 = [52039,554392456];
FuzzerInjectionPoint(16);
        const v10 = /\P{Decimal_Number}/udsgy;
FuzzerInjectionPoint(17);
        function f11() {
FuzzerInjectionPoint(18);
            function f12(a13, a14, a15) {
FuzzerInjectionPoint(19);
                return f12;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f12(v10);
FuzzerInjectionPoint(22);
            return f4;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        function f17() {
FuzzerInjectionPoint(25);
            return v9;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
    } catch(e18) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    return 37;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f2();
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(34);
f2();