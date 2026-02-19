
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974]).copyWithin;
FuzzerInjectionPoint(2);
try { v2.call("undefined"); } catch (e) {}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            const v10 = new Int8Array(5);
FuzzerInjectionPoint(7);
            let v11 = v10[3];
FuzzerInjectionPoint(8);
            v11--;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
    f5();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);