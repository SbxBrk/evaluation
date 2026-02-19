
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -788.5659481938803;
FuzzerInjectionPoint(2);
class C2 {

    static {
FuzzerInjectionPoint(4);
        try { ("undefined").matchAll(this); } catch (e) {}
FuzzerInjectionPoint(5);
        [C2];
FuzzerInjectionPoint(6);
        const v6 = [C2,C2];
FuzzerInjectionPoint(7);
        ["undefined","undefined","undefined","undefined"];
FuzzerInjectionPoint(8);
        const t7 = "undefined";
FuzzerInjectionPoint(9);
        t7.__proto__ = v6;
FuzzerInjectionPoint(10);
        v1++;
FuzzerInjectionPoint(11);
    }

}