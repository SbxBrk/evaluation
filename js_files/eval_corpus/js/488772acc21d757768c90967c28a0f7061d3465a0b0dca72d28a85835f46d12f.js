
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = new Date();
FuzzerInjectionPoint(2);
const v10 = [Date,v9];
FuzzerInjectionPoint(3);
const v11 = v10.pop();
FuzzerInjectionPoint(4);
try { v11.setFullYear(v10, -161n); } catch (e) {}
FuzzerInjectionPoint(5);
function f13() {
FuzzerInjectionPoint(6);
    return eval();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);