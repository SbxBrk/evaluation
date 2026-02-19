
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.a = f0;
FuzzerInjectionPoint(6);
    this.e = f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F1();
FuzzerInjectionPoint(9);
new F1();
FuzzerInjectionPoint(10);
class C8 extends F1 {

    static p(a10, a11, a12) {

        function f13(a14, a15) {
FuzzerInjectionPoint(13);
            function f17(a18) {

                F1 ^= this;
FuzzerInjectionPoint(15);
            }

            this.onmessage = f17;
FuzzerInjectionPoint(17);
            for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(18);
                this[v19] = v19;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const v23 = { arguments: a12, type: "function" };

        Worker();
FuzzerInjectionPoint(23);
        return a11;
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C8();
FuzzerInjectionPoint(27);
new C8();

new C8();
FuzzerInjectionPoint(29);
new Set();
FuzzerInjectionPoint(30);
[-5.0];
FuzzerInjectionPoint(31);
const v31 = [-1000.0,-655552.0132400757];
FuzzerInjectionPoint(32);
[-1000.0,-3.0,1000000000.0,-391956.48061502574,74.35342567444923,1.2989591057435152e+308,Infinity,-1000000.0,301638.9749980981];
FuzzerInjectionPoint(33);
class C33 {

    [v31];

    static {
FuzzerInjectionPoint(36);
        v31 >= this;
FuzzerInjectionPoint(37);
        v31 ?? v31;
FuzzerInjectionPoint(38);
    }

    p(a38, a39) {
FuzzerInjectionPoint(40);
    }

}

function f40() {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
function f41() {
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
class C42 extends f41 {

    get h() {
FuzzerInjectionPoint(48);
        try {
FuzzerInjectionPoint(49);
        } catch(e44) {
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
        try {
FuzzerInjectionPoint(52);
        } catch(e45) {
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
    }

}
FuzzerInjectionPoint(56);
function f46() {
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { this.createExternalizableTwoByteString(); } catch (e) {}