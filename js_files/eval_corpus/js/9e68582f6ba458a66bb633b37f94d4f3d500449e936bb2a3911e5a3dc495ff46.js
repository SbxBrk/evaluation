
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-12338,1024,-1,13146];
FuzzerInjectionPoint(2);
const v1 = [v0,v0,v0];
FuzzerInjectionPoint(3);
class C2 {

    static {
FuzzerInjectionPoint(5);
        this.__proto__ = v1;
FuzzerInjectionPoint(6);
    }

    constructor() {
FuzzerInjectionPoint(8);
        for (let v5 = 0; v5 < 25; v5++) {
FuzzerInjectionPoint(9);
            v1[v0 + v5] = v5;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C2();
FuzzerInjectionPoint(14);
const v8 = { __proto__: C2, 4: v1 };