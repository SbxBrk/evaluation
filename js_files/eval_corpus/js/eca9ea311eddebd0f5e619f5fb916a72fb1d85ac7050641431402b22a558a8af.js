
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = /Bq/vsiy;
FuzzerInjectionPoint(2);
v5.sticky = v5;
FuzzerInjectionPoint(3);
/m2r+/usi;
FuzzerInjectionPoint(4);
[257,-221336722,1073741824,1924771494,64,2147483648,-11182,512];
FuzzerInjectionPoint(5);
[-301079993,-273106660,-2147483647,-9223372036854775807,-65535,-268435456,-40831];
FuzzerInjectionPoint(6);
([536870888,10,1458258353,1000]).keys();
FuzzerInjectionPoint(7);
let v12 = 2n;
FuzzerInjectionPoint(8);
v12++;
FuzzerInjectionPoint(9);
function f21() {
FuzzerInjectionPoint(10);
    const v22 = [];
FuzzerInjectionPoint(11);
    function F23(a25) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        const v26 = this.constructor;
FuzzerInjectionPoint(14);
        try { new v26(); } catch (e) {}
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    new F23();
FuzzerInjectionPoint(17);
    class C29 extends F23 {

        a = v22;

        #o(a31, a32) {
FuzzerInjectionPoint(20);
            super[F23] = a31;
FuzzerInjectionPoint(21);
            v22.#o();
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C29();
FuzzerInjectionPoint(25);
    class C43 {

    }
FuzzerInjectionPoint(27);
    C43.prototype = C43;
FuzzerInjectionPoint(28);
    class C45 {

    }
FuzzerInjectionPoint(30);
    C45();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
try { f21(43334); } catch (e) {}