
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
const v1 = v0.unshift(v0);
FuzzerInjectionPoint(3);
const v2 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(4);
v2[Symbol.toPrimitive] = v1;
FuzzerInjectionPoint(5);
const v6 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(6);
const v7 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(7);
const v13 = {

    m(a9, a10, a11) {
FuzzerInjectionPoint(9);
        new a11(v2, v2);
FuzzerInjectionPoint(10);
        return Symbol;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
try { v13.m(v6, v7, Date); } catch (e) {}