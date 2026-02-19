
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = constructor();
FuzzerInjectionPoint(3);
    v4.parseInt(undefined);
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
const v7 = f2();
FuzzerInjectionPoint(8);
try { v7.createExternalizableString(); } catch (e) {}
FuzzerInjectionPoint(9);
const v9 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
    function f15(a16, a17) {
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
        f2();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v14.toString = f15;
FuzzerInjectionPoint(17);
    class C19 extends Set {

        [v14] = v14;

    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v9.toString = f10;
FuzzerInjectionPoint(22);
let v20 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(23);
try { v20.grow(v9); } catch (e) {}