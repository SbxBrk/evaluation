
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3) {
FuzzerInjectionPoint(3);
        const t2 = "name";
FuzzerInjectionPoint(4);
        t2[this] **= a3;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v4 = new C1();
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    function f6(a7, a8) {
FuzzerInjectionPoint(10);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
            const v16 = ({}).constructor.is(undefined, f6);
FuzzerInjectionPoint(12);
            function f17() {
FuzzerInjectionPoint(13);
                return f17;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            function f18() {
FuzzerInjectionPoint(16);
                return f5;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            function f19(a20) {
FuzzerInjectionPoint(19);
                return a7;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            Object.defineProperty(f17, Symbol, { get: f18, set: f19 });
FuzzerInjectionPoint(22);
            v16 && v16;
FuzzerInjectionPoint(23);
            return "name";
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(26);
        f9();
FuzzerInjectionPoint(27);
        return v4;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f6();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
v4.toString = f5;
FuzzerInjectionPoint(32);
try { v4.o(f5, "name", v4); } catch (e) {}