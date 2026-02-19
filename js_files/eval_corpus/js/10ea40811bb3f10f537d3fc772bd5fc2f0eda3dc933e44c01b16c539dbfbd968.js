
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

const v1 = [-7.774907242868914e+307,1.0,-12.048117209390284,749509.3611971634,850.6591493638921,2.065472725284307,970950.4937701633,9.845320566209232,1.6541540749900187e+308,1000000.0];

let v2 = [-1000000000000.0,1e-15,1.7976931348623157e+308,1e-15,1.0,-3.0,1.2847939447213787e+308];

const v3 = [-2.2250738585072014e-308,-2.220446049250313e-16,2.0,-2.2250738585072014e-308,4.0,-1.116817536616935,-4.0];

function F4(a6) {

    if (!new.target) { throw 'must be called with new'; }

    this.g = v3;

    this.b = a6;

    this.h = v1;

}

F4.caller;

class C8 extends F4 {

    set b(a10) {

    }

    static 16;

    p(a12, a13, a14, a15) {

        a15[v1] = v2;

        v2 = v1;

        return f0;

    }

}

C8.prototype;

C8.g = C8;

function f20() {

    function f22(a23) {

    }

    Symbol.toPrimitive;

    class C26 {

    }

    class C27 {

        get f() {

        }

        static #valueOf(a30) {

            const t34 = super.a;

            t34(1430515024);

            return this;

        }

    }

    const v34 = new C27();

    const v37 = new Int8Array(0);

    let {"e":v38,"g":v39,"h":v40,...v41} = C27;

    v37[v34] = v38;

    class C46 {

        #toString(a48, a49) {

            a48.toString = C46;

        }

        static {

            this.bind(v37);

            let v52;

            try {

            const t0 = 1000;

            v52 = t0();

            } catch (e) {}

            v52 ?? v52;

            v52 ?? v52;

            const v55 = ("message").match();

            this.g = v55;

            try { v55(); } catch (e) {}

        }

    }

    try { f22(f22); } catch (e) {}

    f22(-4294967295);

    return f22;

}

f20();

const v60 = f20();

new Date();

new v60();

%OptimizeMaglevOnNextCall(f20);

const v64 = f20();

v64.caller = v64;