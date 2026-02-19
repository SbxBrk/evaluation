
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(2);
v1[9459] = -23.748771503129433;
FuzzerInjectionPoint(3);
const v2 = [-1373704668,127,1981834245,536870887,536870889,848808726,-55271,31306,-5877,-1073741824];
FuzzerInjectionPoint(4);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(6);
        Object.defineProperty(a5, 3040, { writable: true, value: a5 });
FuzzerInjectionPoint(7);
        a6.length ^= 12098;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v8 = new C3(C3, v2);
FuzzerInjectionPoint(11);
const v9 = v8.constructor;
FuzzerInjectionPoint(12);
try { new v9(v1, v1); } catch (e) {}