
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    gc({});
FuzzerInjectionPoint(3);
    const v6 = ("p").link([4294967296,-8,127,-9007199254740992,-9223372036854775807,10,-14]);
FuzzerInjectionPoint(4);
    const v7 = v6.replaceAll("-9");
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C9 extends f8 {

    }
FuzzerInjectionPoint(10);
    new C9(v7);
FuzzerInjectionPoint(11);
}