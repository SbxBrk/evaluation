
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(2);
const v2 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(3);
const v3 = v1.concat(v2, v2, v1, undefined);
FuzzerInjectionPoint(4);
function F4() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    return { arguments: v3 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 extends F4 {

}
FuzzerInjectionPoint(10);
const v8 = new C7();
FuzzerInjectionPoint(11);
JSON.toJSON = v8;
FuzzerInjectionPoint(12);
JSON.parse(JSON.stringify(JSON));