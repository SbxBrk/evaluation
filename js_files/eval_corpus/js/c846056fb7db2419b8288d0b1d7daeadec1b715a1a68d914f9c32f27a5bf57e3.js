
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        +"u";
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            super.trimRight();
FuzzerInjectionPoint(6);
        } catch(e7) {
FuzzerInjectionPoint(7);
            let v8 = -65535n;
FuzzerInjectionPoint(8);
            v8 **= 65536n;
FuzzerInjectionPoint(9);
            class C10 {

            }
FuzzerInjectionPoint(11);
            var e = C10;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C1();