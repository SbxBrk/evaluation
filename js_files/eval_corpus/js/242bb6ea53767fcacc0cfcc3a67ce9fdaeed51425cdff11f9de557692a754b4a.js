
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 50; v4++) {
FuzzerInjectionPoint(3);
    [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(4);
    const v7 = Array(139);
FuzzerInjectionPoint(5);
    v7.fill();
FuzzerInjectionPoint(6);
    class C9 {

        g = v7;

    }
FuzzerInjectionPoint(9);
    const v10 = new C9();
FuzzerInjectionPoint(10);
    d8.serializer.serialize(v10);
FuzzerInjectionPoint(11);
}