
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [65535,-2147483649,255,-65535,1,1073741824,536870889,-128,9007199254740990,55683];
FuzzerInjectionPoint(2);
const v1 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(3);
v1.pop();
FuzzerInjectionPoint(4);
const v3 = v0.concat(v1, v1, v0);
FuzzerInjectionPoint(5);
function F4() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    return { arguments: v3 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C7 extends F4 {

}
FuzzerInjectionPoint(11);
const v8 = new C7();
FuzzerInjectionPoint(12);
JSON.toJSON = v8;
FuzzerInjectionPoint(13);
JSON.parse(JSON.stringify(JSON));