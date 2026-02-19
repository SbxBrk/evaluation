
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    o(a5) {
FuzzerInjectionPoint(3);
        const t2 = "name";
FuzzerInjectionPoint(4);
        t2[this] **= a5;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C3();
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    function f8(a9, a10) {
FuzzerInjectionPoint(10);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
            const v17 = ({}).constructor.is(257, f8);
FuzzerInjectionPoint(12);
            function f18() {
FuzzerInjectionPoint(13);
                return f8;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            function f19() {
FuzzerInjectionPoint(16);
                return f11;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            function f20(a21) {
FuzzerInjectionPoint(19);
                return a21;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            Object.defineProperty(f18, 65535, { get: f19, set: f20 });
FuzzerInjectionPoint(22);
            return v17 && v17;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(25);
        f11(f8, v6, f8);
FuzzerInjectionPoint(26);
        return "name";
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f8(C3, "name");
FuzzerInjectionPoint(29);
    return 257;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v6.toString = f7;
FuzzerInjectionPoint(32);
try { v6.o(); } catch (e) {}