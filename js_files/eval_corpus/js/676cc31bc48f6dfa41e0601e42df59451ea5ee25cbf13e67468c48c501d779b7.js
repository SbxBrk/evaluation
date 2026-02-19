
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = /\be\cj\cJ\ci\cI\ck\cK/uiy;
FuzzerInjectionPoint(2);
v8.lastIndex = v8;
FuzzerInjectionPoint(3);
/u9[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]4a+b.a*b|c(?:foo)/mvsiy;
FuzzerInjectionPoint(4);
Array.isArray();
FuzzerInjectionPoint(5);
Array();
FuzzerInjectionPoint(6);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
    function F18(a20, a21, a22) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        const v23 = this.constructor;
FuzzerInjectionPoint(10);
        try { new v23(Uint8Array, a21, 64280n); } catch (e) {}
FuzzerInjectionPoint(11);
        this.c = Array;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    new F18();
FuzzerInjectionPoint(14);
    new F18();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);