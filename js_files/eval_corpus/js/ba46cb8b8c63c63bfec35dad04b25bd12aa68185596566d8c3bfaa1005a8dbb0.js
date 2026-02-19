
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-7,-10,-2147483647,6,1544,1683279047,3,2009218123];
FuzzerInjectionPoint(2);
const v2 = new WeakSet();
FuzzerInjectionPoint(3);
v2.add(v0);
FuzzerInjectionPoint(4);
for (let [i7, i8] = (() => {
FuzzerInjectionPoint(5);
        10 >> 10;
FuzzerInjectionPoint(6);
        return [0, 10];
FuzzerInjectionPoint(7);
    })();

    i8--, i7 < i8;

    ) {
FuzzerInjectionPoint(10);
    gc({});
FuzzerInjectionPoint(11);
    v2.add(v2);
FuzzerInjectionPoint(12);
}