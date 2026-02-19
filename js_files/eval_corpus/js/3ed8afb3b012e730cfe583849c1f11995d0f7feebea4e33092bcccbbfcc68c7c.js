
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Date,Date,Date];
FuzzerInjectionPoint(2);
v1.toJSON = Date;
FuzzerInjectionPoint(3);
class C2 {

    c = v1;

}
FuzzerInjectionPoint(6);
const v3 = new C2();
FuzzerInjectionPoint(7);
const v8 = JSON.stringify(v3, 16, 16)[36];
FuzzerInjectionPoint(8);
try { JSON.parse(v8, Array); } catch (e) {}