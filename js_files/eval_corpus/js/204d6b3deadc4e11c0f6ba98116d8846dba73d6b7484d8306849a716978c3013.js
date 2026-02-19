
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 635514115n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [1000000000000.0];
FuzzerInjectionPoint(5);
const v5 = new Proxy(v2, { getOwnPropertyDescriptor: f1 });
FuzzerInjectionPoint(6);
try { Reflect.getOwnPropertyDescriptor(v5); } catch (e) {}
FuzzerInjectionPoint(7);