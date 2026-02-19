
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 32685n;
FuzzerInjectionPoint(2);
new WeakSet();
FuzzerInjectionPoint(3);
class C6 {

    #n(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
        1073741823 % v1;
FuzzerInjectionPoint(6);
        v1 = -11n;
FuzzerInjectionPoint(7);
    }

    get d() {
FuzzerInjectionPoint(9);
        for (const v14 in this) {
FuzzerInjectionPoint(10);
            v1 = -11n;
FuzzerInjectionPoint(11);
            this.m(v14, this, 1073741824n, WeakSet, WeakSet);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
try { C6(); } catch (e) {}
FuzzerInjectionPoint(16);
new C6();
FuzzerInjectionPoint(17);
new C6();
FuzzerInjectionPoint(18);
new C6();
FuzzerInjectionPoint(19);
64 >> 64;
FuzzerInjectionPoint(20);
1024 >> 1024;
FuzzerInjectionPoint(21);
class C24 {

    static n(a26, a27) {
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
let v28;
FuzzerInjectionPoint(26);
try { v28 = WeakSet.n(); } catch (e) {}
FuzzerInjectionPoint(27);
v28 ?? v28;