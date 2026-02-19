
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = F0.bind();
FuzzerInjectionPoint(5);
const v3 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = v2;
FuzzerInjectionPoint(7);
const v7 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(8);
const v8 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(9);
const v14 = {

    m(a10, a11, a12) {
FuzzerInjectionPoint(11);
        new a12(v3);
FuzzerInjectionPoint(12);
        return a12;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
try { v14.m(v7, v8, Date); } catch (e) {}