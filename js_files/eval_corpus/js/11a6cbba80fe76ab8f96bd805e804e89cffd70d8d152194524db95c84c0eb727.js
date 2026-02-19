
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
const v2 = v1.join(v1);
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
const v4 = {};
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v4.get = f5;
FuzzerInjectionPoint(10);
const v9 = new Proxy(C3, v4);
FuzzerInjectionPoint(11);
try { new v9(); } catch (e) {}