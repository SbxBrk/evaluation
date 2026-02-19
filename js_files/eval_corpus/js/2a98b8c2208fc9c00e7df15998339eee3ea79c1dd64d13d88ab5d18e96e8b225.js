
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0,-2551,16,127,-2147483649,-9007199254740992,1270281797,-64138];
FuzzerInjectionPoint(2);
const v1 = [5,-840131865,-16,-1,536870889,1660826561];
FuzzerInjectionPoint(3);
const v2 = {};
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const t4 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(6);
    const v9 = new t4();
FuzzerInjectionPoint(7);
    const t6 = v9.constructor;
FuzzerInjectionPoint(8);
    const v11 = new t6(v9, a4, v2, v1);
FuzzerInjectionPoint(9);
    v1.__proto__ = v11.segment();
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v2, "a", { set: f3 });
FuzzerInjectionPoint(13);
v2.a = v0;
FuzzerInjectionPoint(14);
const v14 = new Int8Array();
FuzzerInjectionPoint(15);
const v15 = v14.constructor;
FuzzerInjectionPoint(16);
try { new v15(v1); } catch (e) {}
FuzzerInjectionPoint(17);