
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

class C2 {

}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = [9.035992748350598,481.86716137815506,-3.4611806206531543,Infinity,-0.0];
FuzzerInjectionPoint(9);
v4.toString = f3;
FuzzerInjectionPoint(10);
try { new Date(-47565, -47565, C1, C1, C2, v4); } catch (e) {}