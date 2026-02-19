
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [511538.87888628105,90.91584764430218,3.0,21.69788949438373,8.726384334538999];
FuzzerInjectionPoint(2);
const v5 = constructor(v0, Int8Array, Int8Array, Int8Array).Intl.DisplayNames;
FuzzerInjectionPoint(3);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(5);
        Reflect.construct(a8, v0, Int8Array);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
try { new C6(v5); } catch (e) {}