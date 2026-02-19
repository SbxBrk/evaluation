
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [65535,-2147483649,255,-65535,1,1073741824,536870889,-128,9007199254740990,55683];
FuzzerInjectionPoint(2);
const v1 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(3);
const v2 = v0.concat(v1, v1, v0);
FuzzerInjectionPoint(4);
function F3() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    return { arguments: v2 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C6 extends F3 {

}
FuzzerInjectionPoint(10);
const v7 = new C6();
FuzzerInjectionPoint(11);
JSON.toJSON = v7;
FuzzerInjectionPoint(12);
JSON.parse(JSON.stringify(JSON));