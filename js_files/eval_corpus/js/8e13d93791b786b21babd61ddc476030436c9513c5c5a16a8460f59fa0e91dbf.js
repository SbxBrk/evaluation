
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
new C1();
FuzzerInjectionPoint(5);
const v4 = [-1000000000.0,1000000000000.0,1.7976931348623157e+308,1000.0,-7.218702273573053,-150.85847316474712];
FuzzerInjectionPoint(6);
class C5 extends C1 {

    [C1] = v4;

}
FuzzerInjectionPoint(9);
v2.name;
FuzzerInjectionPoint(10);
try { C5(); } catch (e) {}
FuzzerInjectionPoint(11);
new WeakMap();
FuzzerInjectionPoint(12);
constructor.e = constructor;
FuzzerInjectionPoint(13);
const v11 = constructor();
FuzzerInjectionPoint(14);
v11.Error;
FuzzerInjectionPoint(15);
v11.performance.measureMemory();