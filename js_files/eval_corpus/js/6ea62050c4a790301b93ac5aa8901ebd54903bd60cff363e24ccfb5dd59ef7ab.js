
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = ([536870912,4])[1];
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    const v4 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(5);
    const v5 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(6);
    const v6 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(7);
    const v15 = {

        m(a8, a9, a10) {
FuzzerInjectionPoint(9);
            function f11() {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            v4.__proto__ = v5;
FuzzerInjectionPoint(12);
            function f12(a13) {
FuzzerInjectionPoint(13);
                return a13;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            Object.defineProperty(a9, "g", { enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(16);
            a10(f11);
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    try { v15.m(v5, v6); } catch (e) {}
FuzzerInjectionPoint(20);
    v2 % v2;
FuzzerInjectionPoint(21);
    return v4;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v18 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(24);
for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(25);
    function F19(a21, a22, a23) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
        v18.toSorted();
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(30);
        Reflect.construct(f0, [f0,f0,f0,f0,f0]);
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    new F19();
FuzzerInjectionPoint(33);
}