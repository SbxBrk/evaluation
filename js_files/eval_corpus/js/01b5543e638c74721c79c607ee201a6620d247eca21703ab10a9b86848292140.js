
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2, a3) {
FuzzerInjectionPoint(3);
        function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            function F10(a12, a13) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
                let v14 = 0;
FuzzerInjectionPoint(8);
                v14++;
FuzzerInjectionPoint(9);
                const v18 = constructor(F10, v14, a13).Realm;
FuzzerInjectionPoint(10);
                v18.createAllowCrossRealmAccess();
FuzzerInjectionPoint(11);
                try { v18.dispose(v14); } catch (e) {}
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            new F10();
FuzzerInjectionPoint(14);
            new F10();
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        new F4();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v24 = new C0();
FuzzerInjectionPoint(20);
class C25 {

    constructor(a27, a28) {
FuzzerInjectionPoint(22);
        a28 >>> a28;
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C25(v24, v24);