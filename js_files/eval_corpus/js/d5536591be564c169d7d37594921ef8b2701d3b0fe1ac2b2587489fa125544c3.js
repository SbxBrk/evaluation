
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    get h() {
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = ("callee").charAt(-4294967295); } catch (e) {}
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return -4294967295;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return v5;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v7 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(12);
function f8() {
FuzzerInjectionPoint(13);
    const v10 = {

        get f() {
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
class C11 {

}
FuzzerInjectionPoint(20);
class C12 {

    static set h(a14) {
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(25);
    C12["p" + v15] = v15;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
let v18 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(28);
try { v18.grow(v7); } catch (e) {}
FuzzerInjectionPoint(29);
Symbol.for(Symbol.match.description);