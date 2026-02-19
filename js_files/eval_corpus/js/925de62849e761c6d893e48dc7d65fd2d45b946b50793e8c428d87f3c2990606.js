
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2) {
FuzzerInjectionPoint(3);
        try { this.o(this, C0, this, C0); } catch (e) {}
FuzzerInjectionPoint(4);
        let v4 = 9007199254740991;
FuzzerInjectionPoint(5);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
            v4 < 30271;
FuzzerInjectionPoint(7);
            const v7 = v4++;
FuzzerInjectionPoint(8);
            v7 >>> v7;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}

const v9 = new C0();
FuzzerInjectionPoint(13);
v9.o();