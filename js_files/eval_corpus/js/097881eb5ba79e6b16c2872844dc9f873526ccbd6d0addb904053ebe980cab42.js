
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    class C2 {

    }
FuzzerInjectionPoint(6);
    const v6 = new BigUint64Array(129);
FuzzerInjectionPoint(7);
    delete C2[v6.reduceRight(Error, C1)];
FuzzerInjectionPoint(8);
    /h\ud808\udf45*/mdy;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
eval(v0);