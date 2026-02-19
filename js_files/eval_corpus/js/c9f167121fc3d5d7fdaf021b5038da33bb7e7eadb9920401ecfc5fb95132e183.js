
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
const v3 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(3);
const v4 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(4);
const v5 = v3.concat(v4, v4, v3, undefined);
FuzzerInjectionPoint(5);
function F6() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    return { arguments: v5, type: v1 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C9 extends F6 {

}
FuzzerInjectionPoint(11);
const v10 = new C9();
FuzzerInjectionPoint(12);
JSON.toJSON = v10;
FuzzerInjectionPoint(13);
JSON.parse(JSON.stringify(JSON));