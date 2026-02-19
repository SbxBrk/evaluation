
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a6++;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
try { new F3(-12n); } catch (e) {}
FuzzerInjectionPoint(6);
const t5 = 1073741823n;
FuzzerInjectionPoint(7);
t5.a = 1073741823n;
FuzzerInjectionPoint(8);
(-12n).a;
FuzzerInjectionPoint(9);
class C10 {

    static 3;

    #d;

}
FuzzerInjectionPoint(13);
C10.constructor;
FuzzerInjectionPoint(14);
class C12 {

}
FuzzerInjectionPoint(16);
for (let v13 = 0; v13 < 100; v13++) {
FuzzerInjectionPoint(17);
    const v20 = {

        valueOf() {
FuzzerInjectionPoint(19);
            const v15 = this.valueOf;
FuzzerInjectionPoint(20);
            try { v15(); } catch (e) {}
FuzzerInjectionPoint(21);
            const v18 = ("dNd").constructor;
FuzzerInjectionPoint(22);
            try { v18.fromCodePoint(); } catch (e) {}
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    v20.valueOf();
FuzzerInjectionPoint(26);
}