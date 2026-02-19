
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = ("major").search("major"); } catch (e) {}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f3.toString(f2, v1, "major").constructor;
FuzzerInjectionPoint(8);
    t6(v1);
FuzzerInjectionPoint(9);
    return "major";
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);