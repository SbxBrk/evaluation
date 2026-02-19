
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [9.035992748350598,481.86716137815506,-3.4611806206531543,Infinity,-0.0];
FuzzerInjectionPoint(5);
v2.toString = f1;
FuzzerInjectionPoint(6);
try { new Date(-1500104204, Date, v2); } catch (e) {}
FuzzerInjectionPoint(7);
let v6 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(8);
v6++;
FuzzerInjectionPoint(9);