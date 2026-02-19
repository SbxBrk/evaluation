
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10000,129,1229124024,16,1073741825,0];
FuzzerInjectionPoint(2);
const v1 = [-17102,9007199254740991,65535];
FuzzerInjectionPoint(3);
const v2 = [-1024];
FuzzerInjectionPoint(4);
const v3 = [-4,-4294967296,7,-65536,1,268435441,-1383093246,-6,-4294967295];
FuzzerInjectionPoint(5);
const v4 = [1073741824,-1616649372];
FuzzerInjectionPoint(6);
const v5 = [58277,64,-3518,1000,-7921];
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(9);
        a10[5] = a10;
FuzzerInjectionPoint(10);
        a11[0] = a11;
FuzzerInjectionPoint(11);
        a10[this] = v4;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C7(v3, v0, v2);
FuzzerInjectionPoint(15);
const v14 = new C7(v5, v1, WeakSet);
FuzzerInjectionPoint(16);
const v15 = v14.constructor;
FuzzerInjectionPoint(17);
try { new v15(0.4432114373111663, v1); } catch (e) {}
FuzzerInjectionPoint(18);
const v17 = new C7(v1, v0, WeakSet);
FuzzerInjectionPoint(19);
const t18 = v17.constructor;
FuzzerInjectionPoint(20);
new t18(WeakSet, WeakSet, v3);