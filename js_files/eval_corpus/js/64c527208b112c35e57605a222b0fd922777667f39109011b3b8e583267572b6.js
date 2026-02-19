
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [10,-6,16,7,-1922800223,0];
FuzzerInjectionPoint(2);
const v1 = [257,1462264917,1453028710];
FuzzerInjectionPoint(3);
const v2 = [-7];
FuzzerInjectionPoint(4);
class C3 {

    static #p(a5) {
FuzzerInjectionPoint(6);
        [v1,v0,v0];
FuzzerInjectionPoint(7);
        [v0];
FuzzerInjectionPoint(8);
    }

    o(a9, a10) {
FuzzerInjectionPoint(10);
        const v11 = super.b;
FuzzerInjectionPoint(11);
        let v12 = 0;
FuzzerInjectionPoint(12);
        for (const v13 of v1) {
FuzzerInjectionPoint(13);
            function F14(a16, a17) {
FuzzerInjectionPoint(14);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
                this.g = v11;
FuzzerInjectionPoint(16);
                v0[v1] = v1;
FuzzerInjectionPoint(17);
                v0 = C3;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            F14(C3);
FuzzerInjectionPoint(20);
            F14(C3, v2);
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        Set();
FuzzerInjectionPoint(23);
        v12++;
FuzzerInjectionPoint(24);
        return v2;
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
const v23 = new C3();
FuzzerInjectionPoint(28);
new C3();
FuzzerInjectionPoint(29);
new C3();
FuzzerInjectionPoint(30);
function f27() {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
function f28() {
FuzzerInjectionPoint(33);
    return -59585;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
try { f27["codePointAt"](f27, 268435441n, 12n); } catch (e) {}
FuzzerInjectionPoint(36);
const v34 = Symbol.iterator;
FuzzerInjectionPoint(37);
const v40 = {

    [v34]() {
FuzzerInjectionPoint(39);
        let v36 = 10;
FuzzerInjectionPoint(40);
        const v39 = {

            next() {
FuzzerInjectionPoint(42);
                v36--;
FuzzerInjectionPoint(43);
                return v36;
FuzzerInjectionPoint(44);
            },

        };
FuzzerInjectionPoint(46);
    },

};
FuzzerInjectionPoint(48);
["codePointAt",-59585,v23];