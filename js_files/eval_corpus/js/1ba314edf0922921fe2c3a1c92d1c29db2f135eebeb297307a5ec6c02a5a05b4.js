
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakMap();
FuzzerInjectionPoint(2);
class C3 {

    p(a5) {
FuzzerInjectionPoint(4);
        a5 && a5;
FuzzerInjectionPoint(5);
        new Proxy(v2, {});
FuzzerInjectionPoint(6);
        return WeakMap;
FuzzerInjectionPoint(7);
    }

    static #a;

    f;

}
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
let v11 = 0;
FuzzerInjectionPoint(13);
v11++;
FuzzerInjectionPoint(14);
const v15 = constructor(constructor).Realm;
FuzzerInjectionPoint(15);
try { v15.createAllowCrossRealmAccess(); } catch (e) {}
FuzzerInjectionPoint(16);
try { v15.dispose(v11); } catch (e) {}