
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    o(a6) {
FuzzerInjectionPoint(3);
        const t2 = "name";
FuzzerInjectionPoint(4);
        t2[this] **= a6;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C4();
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
        const v16 = ({}).constructor.is(257, 1000000.0);
FuzzerInjectionPoint(11);
        function f17() {
FuzzerInjectionPoint(12);
            return "name";
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        function f18() {
FuzzerInjectionPoint(15);
            return a13;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        function f19(a20) {
FuzzerInjectionPoint(18);
            return a13;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        Object.defineProperty(f17, 65535, { get: f18, set: f19 });
FuzzerInjectionPoint(21);
        return undefined && v16;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(24);
    return f10(1000000.0, f10, undefined);
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v7.toString = f8;
FuzzerInjectionPoint(27);
try { v7.o(f8, 257, 1000000.0); } catch (e) {}