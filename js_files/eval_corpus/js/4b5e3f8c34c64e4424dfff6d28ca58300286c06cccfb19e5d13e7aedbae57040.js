
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 {

    o(a4) {
FuzzerInjectionPoint(5);
        let v5 = 0;
FuzzerInjectionPoint(6);
        while ((() => {
FuzzerInjectionPoint(7);
                const v7 = v5 < 30271;
FuzzerInjectionPoint(8);
                const v8 = C1 && v7;
FuzzerInjectionPoint(9);
                this.d -= 3;
FuzzerInjectionPoint(10);
                this[v8] = a4;
FuzzerInjectionPoint(11);
                return v7;
FuzzerInjectionPoint(12);
            })()) {
FuzzerInjectionPoint(13);
            v5++;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v10 = new C2();
FuzzerInjectionPoint(18);
v10.o();