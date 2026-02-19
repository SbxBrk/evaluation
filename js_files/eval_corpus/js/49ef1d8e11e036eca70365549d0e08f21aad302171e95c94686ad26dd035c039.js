
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[0.6272003961623817,-1000000.0,0.4591495940964663,2.220446049250313e-16,1000000000.0,-1.0,-792481.1024104208,3.009228372555967e+307];

function f4() {

    function f6() {

        function f8(a9) {

            return a9;

        }

        this.onmessage = f8;

        gc();

    }

    new Worker(f6, { type: "function" });

    return f4;

}

const v16 = f4();

const v17 = /\u{12345}\u{23456}/dvi;

function f18(a19, a20) {

    v16();

}

v17.toString = f18;

class C22 extends Set {

    [v17] = v17;

}