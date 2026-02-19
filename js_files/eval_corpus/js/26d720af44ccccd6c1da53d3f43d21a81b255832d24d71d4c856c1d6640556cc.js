
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

    toString(a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v5 = Symbol.iterator;
FuzzerInjectionPoint(6);
const v11 = {

    [v5]() {
FuzzerInjectionPoint(8);
        const v10 = {

            next() {
FuzzerInjectionPoint(10);
                const v9 = {};
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v12 = new C1();
FuzzerInjectionPoint(16);
const v13 = new C1();
FuzzerInjectionPoint(17);
try { v13.toString(C1); } catch (e) {}
FuzzerInjectionPoint(18);
[v12];
FuzzerInjectionPoint(19);
class C16 {

    constructor(a18, a19, a20) {
FuzzerInjectionPoint(21);
        const v21 = this?.constructor;
FuzzerInjectionPoint(22);
        try { new v21(a19, v12, this); } catch (e) {}
FuzzerInjectionPoint(23);
        a18.constructor;
FuzzerInjectionPoint(24);
        a20.d = a20;
FuzzerInjectionPoint(25);
        const v24 = v12[189];
FuzzerInjectionPoint(26);
        v24 ?? v24;
FuzzerInjectionPoint(27);
        [[],this,v12,v24];
FuzzerInjectionPoint(28);
    }

    #toString(a29, a30, a31, a32) {
FuzzerInjectionPoint(30);
        function F33(a35, a36) {
FuzzerInjectionPoint(31);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        new F33();
FuzzerInjectionPoint(34);
        return a31;
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
const v38 = new C16(C1, v12, C16);

v38.b = v38;
FuzzerInjectionPoint(39);
const v39 = new C16(C1, v12, v38);
FuzzerInjectionPoint(40);
new C16(v39, v39, WeakMap);
FuzzerInjectionPoint(41);
[1,-1423309145,-10,4,0,4294967295];
FuzzerInjectionPoint(42);
function f42(a43, a44, a45) {
FuzzerInjectionPoint(43);
    function f47(a48) {
FuzzerInjectionPoint(44);
        return this;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    636.9995093814564 ** 1073741824;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v54 = {};